import React, { use } from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const MarksChart = ({ marksPromise }) => {
  const marksDataRes = use(marksPromise);
  const marksData = marksDataRes.data;
  console.log(marksData);
  const marksChartData = marksData.map((studentData) => {
    const student = {
      id: studentData.id,
      name: studentData.name,
      math: studentData.math,
      physics: studentData.physics,
      chemistry: studentData.chemistry,
    };
    const avg = (student.chemistry + student.physics + student.math) / 3;
    student.avg = avg;
    return student;
  });
  console.log(marksChartData);
  return (
    <div>
      <BarChart width={1500} height={500} data={marksChartData}>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Bar dataKey="math" fill="#8884d8"></Bar>
        <Bar dataKey="physics" fill="#82ca9d" />
        <Bar dataKey="chemistry" fill="#ffc658" />
        <Bar dataKey="avg" fill="#ff7300" />
      </BarChart>
    </div>
  );
};

export default MarksChart;
