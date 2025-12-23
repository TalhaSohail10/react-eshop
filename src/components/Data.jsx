import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Data = () => {
    const [fakeData, setFakeData] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products/')
                setFakeData(response.data)

            }
            catch (err) {
                console.log("Error : ", err)
            }
        }

        fetchData()



        // console.log(response.data())

    }, [])


    useEffect(() => {
        console.log(fakeData)


    }, [fakeData])


    return (
        <div>
            Data Fetching
            {fakeData.map(item => (
                <div>
                    {item.image}
                </div>

            ))}
            <br />
            {/* <button onClick={}> Calling</button> */}
        </div>

    )
}

export default Data
