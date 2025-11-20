// @ts-nocheck
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


 
function UpdatePopup({ edata = [], id, onClose, onUpdate }) {
  const taskType = ["small", "medium", "high"];

  const [data, setData] = useState({
    task: "",
    description: "",
    taskType: "",
  });

  // initialize form when edata or id changes
  useEffect(() => {
    if (!edata || !id) return;

    // find by id safely (coerce to string to avoid type issues)
    const found = edata.find((item) => String(item.id) === String(id));
    if (found) {
      setData({
        task: found.task ?? "",
        description: found.description ?? "",
        taskType: found.taskType ?? "",
      });
    }
  }, [edata, id]);

  // handle input changes
  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // submit: update the array, save to localStorage, notify parent, close
  const handleonsubmit = (e) => {
    e.preventDefault();

    // load current array (fallback to edata or empty array)
    const raw = localStorage.getItem("datas");
    const arr = raw ? JSON.parse(raw) : edata ?? [];

    // update matching item by id (string-safe comparison)
    const updated = arr.map((item) =>
      String(item.id) === String(id) ? { ...item, ...data } : item
    );

    // save back
    localStorage.setItem("datas", JSON.stringify(updated));

    // notify parent (optional)
    if (typeof onUpdate === "function") onUpdate(updated);

    // close popup (optional)
    if (typeof onClose === "function") onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => typeof onClose === "function" && onClose()}
      />

      <form
        onSubmit={handleonsubmit}
        className="relative z-10 bg-white shadow-xl border border-gray-300 p-6 w-[350px] rounded-2xl flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Update Task</h3>
          <button
            type="button"
            onClick={() => typeof onClose === "function" && onClose()}
            aria-label="Close"
            className="p-1 rounded hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Task Field */}
        <div className="flex flex-col gap-1">
          <label className="font-semibold text-gray-700">Task</label>
          <input
            name="task"
            value={data.task}
            onChange={handleOnchange}
            type="text"
            placeholder="Enter your task"
            className="bg-gray-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Description Field */}
        <div className="flex flex-col gap-1">
          <label className="font-semibold text-gray-700">Description</label>
          <input
            name="description"
            value={data.description}
            onChange={handleOnchange}
            type="text"
            placeholder="Enter description"
            className="bg-gray-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Task Type Dropdown */}
        <div className="flex flex-col gap-1">
          <label className="font-semibold text-gray-700">Task Type</label>

          <select
            onChange={handleOnchange}
            name="taskType"
            value={data.taskType}
            className="w-full max-w-[200px] p-2 rounded border focus:outline-none"
            required
          >
            <option value="" hidden>
              Select
            </option>
            {taskType.map((item, index) => (
              <option className="bg-blue-100 text-sm" key={index} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <div className="flex justify-between pt-2 items-center">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition"
          >
            Save
          </button>

          {/* keep the link if you want quick navigation */}
          <Link to="table" className="text-blue-700 font-semibold underline">
            Show Table
          </Link>
        </div>
      </form>
    </div>
  );
}

export default UpdatePopup;
