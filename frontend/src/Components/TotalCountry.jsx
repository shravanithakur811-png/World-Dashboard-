import React, { useState, useEffect } from 'react'
import axios from 'axios'

const TotalCountry = () => {
  const [totalCountryCounts, settotalCountryCounts] = useState(null)

  async function fetchData() {
    try {
      const res = await axios.get(
        'http://localhost:7000/TotalCountryCount'
      )

      if (res.data.success) {
        settotalCountryCounts(
          res.data.totalCountryCounts
        )
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div style={{
    fontSize: "22px",
    fontWeight: "bold"
  }}>
      {/* TotalCountry : */}
      {totalCountryCounts?.countCountry}
    </div>
  )
}

export default TotalCountry