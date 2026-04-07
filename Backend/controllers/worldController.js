const dbConnect = require('../config/db')



async function totalPopulation(req, res) {
        // const q1 = 'SELECT SUM(Population) AS TotalPopulation FROM country;';
        const q1 = 'SELECT SUM(Population) AS TotalPopulation FROM world.country;';
        
        dbConnect.query(q1, (err, result) => {
    if (err) {
        console.log(err);
        return res.status(500).send({ error: "Database error" });
    }

    const tp = result[0].TotalPopulation;
    res.status(200).send({ TotalPopulation: tp });
});  
}

function topTenPopCountry(req,res){
    // const q2 = 'select Name, Population from country order by Population Desc limit 10;'

    const q2 = 'select Name, Population from world.country order by Population Desc limit 10;'

    dbConnect.query(q2, (err,result)=>{
        const topTenCountry = result;
        console.log(topTenCountry)
        res.status(200).send({success:true,topTenCountry:topTenCountry })
    })
}

function TotalCountryCount(req,res){
    // const q3 = 'select count(*) as countCountry from country;' 
    
    const q3 = 'select count(*) as countCountry from world.country;' 

    // [{countCountry:567}]

    dbConnect.query(q3,(err,result)=>{
        
        if(err){
            console.log("DB Error:", err);
            return res.status(500).send({ error: err.message });
        }

        if(!result || result.length === 0){
            return res.status(404).send({ message: "No data found" });
        }

        const totalCountryCounts = result[0];

        res.status(200).send({
            success:true,
            totalCountryCounts: totalCountryCounts
        });
    })
}

module.exports = {
totalPopulation,
topTenPopCountry,
TotalCountryCount
}