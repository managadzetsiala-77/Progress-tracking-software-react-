import { use } from "react";
import { departments, priorities, statuses, employees } from "./appConfig";
import { useCreateData, useGetData } from "./services/useApi";

export default function App() {
  const { data: status } = useGetData(statuses);
  const { data: priority } = useGetData(priorities);
  const { data: department } = useGetData(departments);
  const { data: employ } = useGetData(employees);

  console.log(status);
  console.log(priority);
  console.log(department);
  // console.log(employ);

  const newEmploye ={

  "name": "ზაზა",
  "surname": "მოტოროლა",
  "avatar": "string",
  "department_id": 1

  }
  const {create: createNewEmpliye} = useCreateData()

  function handleclick() {
  createNewEmpliye(employees, newEmploye)
  }

  return <div>
    <h2>TEST</h2>
    <button className="bg-blue-700 p-3 text-white" onClick={handleclick}>add new imploye</button>
  </div>;
}
