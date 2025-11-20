// @ts-nocheck

import React, { useState } from 'react'
import { Link, useNavigate, } from 'react-router-dom';


function Home() {

    const navigate=useNavigate()


    const taskType = ["small", "medium", "high",];

    const [data, setData] = useState({
        task: "",
        description: "",
        taskType: ""

    })

    const handleOnchange = (e) => {

        const { name, value } = e.target

        setData((pre) => ({ ...pre, [name]: value }))


    }

    const handleonsubmit = (e) => {
        e.preventDefault();


          const id = self.crypto.randomUUID();

          const newtask={...data,id}

        // get existing data
        let res = localStorage.getItem("datas");

        // if nothing in localStorage make empty array
        if (!res) {
            res = [];
        } else {
            res = JSON.parse(res); // convert string to array
        }



      
        // add new data


        const update = [...res,newtask];


        // save back to localStorage
        localStorage.setItem("datas", JSON.stringify(update));
    };


    return (
        <div className="bg-blue-100 h-screen flex items-center justify-center">
            <form onSubmit={handleonsubmit} className="bg-white shadow-xl border border-gray-300 p-6 w-[350px] rounded-2xl flex flex-col gap-4">

                {/* Task Field */}
                <div className="flex flex-col gap-1">
                    <label className="font-semibold text-gray-700">Task</label>
                    <input
                        name='task'
                        value={data.task}
                        onChange={handleOnchange}
                        type="text"
                        placeholder="Enter your task"
                        className="bg-gray-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Description Field */}
                <div className="flex flex-col gap-1">
                    <label className="font-semibold text-gray-700">Description</label>
                    <input
                        name='description'
                        onChange={handleOnchange}
                        value={data.description}
                        type="text"
                        placeholder="Enter description"
                        className="bg-gray-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Task Type Dropdown */}
                <div className="flex flex-col gap-1">
                    <label className="font-semibold text-gray-700">Task Type</label>

                    <select
                        onChange={handleOnchange}
                        name='taskType'
                        value={data.taskType}
                        className="w-full  max-w-[200px] p-2 rounded border focus:outline-none"

                    >
                        <option value="" hidden>Select</option>
                        {taskType.map((item, index) => (
                            <option className='bg-blue-100 min-h-1 overflow-scroll  text-sm ' key={index} value={item}>{item}</option>
                        ))}
                    </select>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-2">
                    <button
                        type='submit'
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-10 rounded-lg shadow-md transition"
                    >
                        Submit
                    </button>

                    <Link  to={"table"} >show table</Link>
                </div>

            </form>
        </div>
    );
}

export default Home;
