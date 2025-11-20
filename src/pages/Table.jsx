// @ts-nocheck
import React, { useEffect, useState } from 'react'
import Deletepopup from '../component/Deletepopup'
import UpdatePopup from '../component/UpdatePopup';

function Table() {
  const [tableData, setTableData] = useState([]);
  const tablehead = ["task", "description", "taskType", "actions"];

  const [isopenDelete, setisopenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

    const [isopenupdate, setisopenupdate] = useState(false);

  useEffect(() => {
    let res = localStorage.getItem("datas");
    res = res ? JSON.parse(res) : [];
    setTableData(res);
  }, [isopenDelete]);

  return (
    <div className="p-4">

      <table className="bg-amber-200 w-full border-collapse">
        <thead className="bg-blue-200 border">
          <tr>
            {tablehead.map((item, i) => (
              <th key={i} className="border p-2 text-center">{item}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {tableData.map((item, index) => (
            <tr key={item.id || index} className="border">
              <td className="border p-2 w-[200px]">{item.task}</td>
              <td className="border p-2">{item.description}</td>
              <td className="border p-2 w-[200px] text-center">{item.taskType}</td>

              <td className="border p-2 text-center w-[300px]">
                {/* Delete Button */}
                <button
                  className="bg-red-500 text-white py-1 px-6 rounded mr-3"
                  onClick={() => {
                    setSelectedId(item.id);        // pass ID
                    setisopenDelete(true);         // open modal
                  }}
                >
                  Delete
                </button>

                {/* Update Button */}
                <button className="bg-green-500 text-white py-1 px-6 rounded"
                  onClick={()=>{setSelectedId(item.id);setisopenupdate(true)}} >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Modal */}
      {isopenDelete && (
        <Deletepopup
          id={selectedId}
          close={() => setisopenDelete(false)}
          data={tableData}
        />
      )}



      {/* update */}

      {isopenupdate&&(
        <UpdatePopup   id={selectedId} edata={tableData} />
      )}
    </div>
  );
}

export default Table;
