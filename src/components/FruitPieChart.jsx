import { Cell, Pie, PieChart } from "recharts"
import { fruitData } from "../data/data"
import { useMemo } from "react"



export default function FruitPieChart() {

    const dataSet = useMemo(() => [
        {
            name: "apples",
            total: fruitData.reduce((acc, curValue) => {
                return curValue.apples + acc
            }, 0)
        },
        {
            name: "avocados",
            total: fruitData.reduce((acc, curValue) => {
                return curValue.avocados + acc
            }, 0)
        },
        {
            name: "oranges",
            total: fruitData.reduce((acc, curValue) => {
                return curValue.oranges + acc
            }, 0)
        }
    ])
    
    console.log(dataSet);

    const colors = ["#fd5d5dff", "#82ca9d", "#ffb224ff"]

    return (
        <div>
            <PieChart width={730} height={250}>
                <Pie
                data={dataSet} 
                dataKey="total" 
                nameKey="name" 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={80} 
                fill="#82ca9d" 
                label >
                    {dataSet.map((fruit, index)=> (
                        <Cell key={index} fill={colors[index]} />
                    ))}
                </Pie>
            </PieChart>
        </div>
    )

}