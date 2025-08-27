import {
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import { fruitData } from "../data/data";

export default function FruitLineChart() {
    console.log(fruitData)

    return (
        <div >
            <LineChart
                width={730}
                height={250}
                data={fruitData}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="apples" stroke="#fd5d5dff" />
                <Line type="monotone" dataKey="avocados" stroke="#82ca9d" />
                 <Line type="monotone" dataKey="oranges" stroke="#ffb224ff" />
            </LineChart>

        </div>
    );
}