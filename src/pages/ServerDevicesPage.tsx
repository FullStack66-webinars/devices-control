import { useState } from "react";
import type { Device } from "../types/device";
import { getDevices } from "../api/devicesApi";
import DeviceList from "../components/DeviceList";
import { countActiveDevices } from "../utils/deviceUtils";

type RequestState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; data: Device[] }
    | { status: "error"; message: string };

export default function ServerDevicesPage() {
    const [request, setRequest] = useState<RequestState>({ status: "idle" });

    async function loadDevices() {
        if (request.status === "loading") return;

        setRequest({ status: "loading" });
        try {
            const data = await getDevices();
            setRequest({ status: "success", data });
        } catch (error) {
            const message =
                error instanceof Error ? error.message : "Could not load devices.";
            setRequest({ status: "error", message });
        }
    }

    return (
        <main className="page">
            <h1>Server Devices</h1>

            {request.status === "idle" && (
                <div className="actions">
                    <button type="button" onClick={loadDevices}>
                        Load devices
                    </button>
                </div>
            )}

            {request.status === "loading" && <p className="muted">Loading devices...</p>}

            {request.status === "error" && (
                <>
                    <p className="field-error" role="alert">
                        {request.message}
                    </p>
                    <div className="actions">
                        <button type="button" onClick={loadDevices}>
                            Retry
                        </button>
                    </div>
                </>
            )}

            {request.status === "success" && (() => {
                const total = request.data.length;
                const active = countActiveDevices(request.data);
                const inactive = total - active;

                return (
                    <>
                        <p>
                            Total {total} · Active {active} · Inactive {inactive}
                        </p>
                        <div className="actions">
                            <button type="button" onClick={loadDevices}>
                                Refresh
                            </button>
                        </div>
                        <DeviceList
                            devices={request.data}
                            emptyMessage="No devices found"
                            readOnly
                        />
                    </>
                );
            })()}
        </main>
    );
}