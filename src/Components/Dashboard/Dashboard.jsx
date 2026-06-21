import React from 'react'
import { useState, useEffect } from 'react'
import {database} from '../../firebase'
import './Dashboard.css';

import {ref, onValue} from 'firebase/database'

const Dashboard = () => {

    //const [state, setState] = useState(0)

    const [sensorData, setSensorData] = useState({
        Temperature : 0,
        Humidity : 0,
        Gas : 0,
    })

    useEffect(() => {
        const sensorRef = ref(database, "SensorData");

        onValue(sensorRef, (snapshot) => {
            const data = snapshot.val();

            if(data){
                setSensorData(data);
            }
        });
    },[]);


  return (
    <>
  <h1>IoT Sensor Dashboard</h1>

  <div className="dashboard">
    <div className="data">
      <h2> 1.Temperature</h2>
      <p>{sensorData.Temperature}°C</p>
    </div>

    <div className="data">
      <h2>2.Humidity</h2>
      <p>{sensorData.Humidity}%</p>
    </div>

    <div className="data">
      <h2> 3.Gas</h2>
      <p>{sensorData.Gas}</p>
    </div>
  </div>
</>
  )
}

export default Dashboard


