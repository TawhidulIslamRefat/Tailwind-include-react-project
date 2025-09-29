import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
const resultsData = [
  {
    "id": 1,
    "name": "Rahim Ahmed",
    "math": 85,
    "physics": 78,
    "chemistry": 92
  },
  {
    "id": 2,
    "name": "Karim Hossain",
    "math": 90,
    "physics": 82,
    "chemistry": 88
  },
  {
    "id": 3,
    "name": "Sumaiya Akter",
    "math": 75,
    "physics": 80,
    "chemistry": 70
  },
  {
    "id": 4,
    "name": "Nusrat Jahan",
    "math": 88,
    "physics": 85,
    "chemistry": 90
  },
  {
    "id": 5,
    "name": "Sabbir Khan",
    "math": 70,
    "physics": 68,
    "chemistry": 72
  },
  {
    "id": 6,
    "name": "Tania Sultana",
    "math": 95,
    "physics": 92,
    "chemistry": 96
  },
  {
    "id": 7,
    "name": "Rakibul Islam",
    "math": 60,
    "physics": 65,
    "chemistry": 62
  },
  {
    "id": 8,
    "name": "Mitu Chowdhury",
    "math": 78,
    "physics": 82,
    "chemistry": 80
  },
  {
    "id": 9,
    "name": "Shakib Hasan",
    "math": 85,
    "physics": 88,
    "chemistry": 90
  },
  {
    "id": 10,
    "name": "Jannat Ferdous",
    "math": 92,
    "physics": 90,
    "chemistry": 94
  }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={300} height={500} data={resultsData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey={'math'} stroke='red'></Line>
                <Line dataKey={'physics'} stroke='green'></Line>
                <Line dataKey={'chemistry'}></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;