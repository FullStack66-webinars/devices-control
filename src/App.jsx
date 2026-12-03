import { useState } from 'react'
import './App.css'
import DeviceList from "./components/DeviceList.jsx";
import {initialDevices} from "./data/devices.ts";
import DeviceForm  from "./components/DeviceForm.jsx";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation.js";


function App() {
    const [devices, setDevices] = useState(initialDevices);
    const [isFormOpen, setIsFormOpen] = useState(false);

    function editDevice(id, newName) {
        const error = validateDeviceName(newName, devices, id);
        if (error) {
            return error;
        }

        const name = newName.trim();
        setDevices(prev => prev.map(device => (device.id === id ? {...device, name} : device)));
        return "";
    }

    function deleteDevice(id) {
        setDevices(prev => prev.filter(device => device.id !== id));
    }

    function addDevice(deviceData) {
        const errors = validateDevice(deviceData, devices);
        if (Object.keys(errors).length > 0) {
            return errors;
        }

        const newDevice = {
            id: crypto.randomUUID(),
            name: deviceData.name.trim(),
            platform: deviceData.platform,
            isActive: deviceData.isActive,
        };

        setDevices(prev => [...prev, newDevice]);
        setIsFormOpen(false);
        return errors;
    }

    return (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {
                !isFormOpen && (
                    <div className="actions">
                        <button
                            onClick={() => setIsFormOpen(true)}>
                            Add Device
                        </button>
                    </div>
                )
            }

            {
                isFormOpen && (
                    <DeviceForm
                        onAdd={addDevice}
                        onCancel={() => setIsFormOpen(false)}
                    />
                )
            }

            <p className="summary">
                Number of devices: {devices.length}
            </p>

            <DeviceList
                devices={devices}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
            />
        </main>
    )
}

export default App


// git fetch origin - Загружаем гит обьекты с удаленного репозитория,если есть различия с локальными то они не будут автоматически слиты с локальными изменениями.
// git pull origin main - Загружает изменения с удаленного репозитория и автоматически сливает их с локальными изменениями.
//git status - Показывает текущее состояние рабочего каталога и индекс, включая изменения, которые были подготовлены к коммиту и которые еще не были подготовлены.
//git npm version - Показывает текущую версию npm.
//git commit -m "message" - Создает коммит с указанным сообщением.
//git push origin main - Отправляет локальные коммиты в удаленный репозиторий.
//git branch - Показывает список локальных веток и указывает текущую ветку.
//git checkout branch_name - Переключается на указанную ветку.
//git merge branch_name - Сливает указанную ветку с текущей веткой.
//git log - Показывает историю коммитов текущей ветки.
//git diff - Показывает изменения в файлах, которые еще не были подготовлены к коммиту.
// git fetch origin pull/12/head:refs/remotes/origin/pr-12-preview - Загружает изменения из pull request с номером 12 и создает локальную ветку для предварительного просмотра.
// git checkout pr-12-preview - Переключается на локальную ветку для предварительного просмотра pull request с номером 12.
