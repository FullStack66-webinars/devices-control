import {Link, useParams,useNavigate} from "react-router";
import {Device} from "../types/device";
import {JSX, useState} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
}

export default function DevicesDetailPage({devices, toggleDeviceStatus, editDevice, deleteDevice}: DevicesDetailPageProps): JSX.Element {
    const [isEditing, setIsEditing]= useState(false);
    const [draftName,setDraftName]=useState("");
    const [nameError,setNameError]=useState("");
    const {id} = useParams();
    const navigate = useNavigate();


    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    const handleStartEditing=()=>{
            setIsEditing(true);
            setDraftName(device.name);
            setNameError("");
    }
    const handleSave = () => {
        const error = editDevice(device.id, draftName);
        if (error){
            setNameError(error);
            return
        }
        setNameError("");
        setIsEditing(false);
    }
    const handleCancel = () => {
        setIsEditing(false);
        setDraftName(device.name);
        setNameError("");
    }
    const handleDelete = () => {
        deleteDevice(device.id);
        navigate("/", {replace: true});
    }
    
    return (
        <main className="page">
            <h1>{device.name}</h1>
            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>

            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
            <div className="actions"><button onClick={() => toggleDeviceStatus(device.id)}>
                {device.isActive? "Deactivate" : "Activate"}</button>
                {isEditing?(<>
                  <input  type="text"
                          value={draftName}
                          onChange={(event)=>setDraftName(event.currentTarget.value)}
                  />
                  {nameError && <p>{nameError}</p>}
                   <button onClick={handleSave}>Save</button>
                   <button onClick={handleCancel}>Cancel</button>

              </>  ) :
                    ( <button onClick={handleStartEditing}>Edit</button>)}

                 <button onClick={handleDelete}>Delete</button>
                 <Link className="link" to="/">Back to devices</Link>


            </div>
        </main>
    )
}
