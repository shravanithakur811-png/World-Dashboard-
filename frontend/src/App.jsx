import { color } from 'chart.js/helpers'
import TopTenCountry from './Components/TopTenCountry'
import TotalCountry from './Components/TotalCountry'
import TotalPopulation from './Components/TotalPopulation'

function App() {
  return (
    <div style={{ minHeight: "100vh",
  padding: "30px",
  fontFamily: "Arial",

  backgroundColor:"#c9d9e9"}}>
      <h1 style={{ textAlign: "center",
  fontWeight: "bold",
  color: "#2c3e50",
  marginBottom: "40px" }}>
        🌍 WORLD DASHBOARD
      </h1>

      {/* Cards */}
      <div style={{
       display: "flex",
  justifyContent: "center",
  gap: "60px",
  marginBottom: "40px"
        }}>
        <div style={cardStyle}>
          <h3>Total Countries</h3>
          <TotalCountry />
        </div>

        <div style={cardStyle}>
          <h3>Total Population</h3>
          <TotalPopulation />
        </div>
      </div>
        
         
      {/* Table */}
      <div style={{
    background:
      "linear-gradient(to right, #ecdafd, #a7c1db)",

    padding: "25px",

    borderRadius: "20px",

   minHeight:"450",

    boxShadow:
      "0 10px 30px rgba(0,0,0,0.2)",

    marginTop: "30px"
  }}>
        <TopTenCountry />
      </div>
    </div>
  )
}

const cardStyle = {
 background:
    "linear-gradient(to right, #dfe9f3, #ffffff)",

  padding: "25px",

  borderRadius: "15px",

  width: "230px",

  textAlign: "center",

  boxShadow:
    "0 8px 20px rgba(0,0,0,0.15)"
}

export default App