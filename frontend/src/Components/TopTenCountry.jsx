import axios from 'axios'
import React, { useEffect, useState } from 'react'

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from 'recharts'

const TopTenCountry = () => {
    const [top10CountryPop, setTop10CountryPop] = useState([])

    async function fetchData() {
        const res = await axios.get(
            'http://localhost:7000/topTenPopCountry'
        )

        console.log(res.data)

        if (res.data.success) {
            setTop10CountryPop(res.data.topTenCountry)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <div>
                <h3>Top 10 Countries Population</h3>

                {/* 📊 BAR CHART */}
                <div style={{
                    width: "100%",
                    height: "400px",
                    minHeight:"400px"
                    }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={top10CountryPop}>
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="Name" />

                            <YAxis 
                            tickFormatter={(value) =>
    value.toLocaleString()
  }/>

                            <Tooltip
                            formatter={(value) =>
    value.toLocaleString()
  } />

                            <Bar dataKey="Population"
                                fill="#5a27a2"
                                radius={[8, 8, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* 📋 TABLE
                <table className='table'>
                    <thead>
                        <tr>
                            <th>Country</th>
                            <th>Population</th>
                        </tr>
                    </thead>

                    <tbody>
                        {top10CountryPop.map((c, i) => (
                            <tr key={i}>
                                <td>{c.Name}</td>
                                <td>{c.Population}</td>
                            </tr>
                        ))}
                    </tbody>
                </table> */}
            </div>
        </>
    )
}

export default TopTenCountry