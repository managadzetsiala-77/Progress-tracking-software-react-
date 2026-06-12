import { useEffect, useState } from "react";
import {createData, getData} from "./api";

export const useGetData = (endpoint: string) => {
  const [data, setData] = useState();

  useEffect(() => {
    getData(endpoint).then((data) => setData(data));
  }, [endpoint]);

  return { data };
};

export const useCreateData = <T>(endpoint: string, newData: T) => {
function create(endpoint: string, newData: T) {
  return createData(endpoint, newData) 
}

return {create}


}
