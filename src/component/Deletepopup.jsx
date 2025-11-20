
import React from 'react'



function Deletepopup({id,close,data}) {

  
    // console.log(data,"iuij");
    
    const deleteitem=()=>{


    const filterdata= data.filter(item=>item.id !==id)

       
    localStorage.setItem("datas",JSON.stringify(filterdata))
    
close()


    }


  return (
    <>
      <div
      className=' fixed inset-0 bg-black/50 flex justify-center pt-20'
      >
      
     
     <div  className='bg-yellow-50 w-[400px] h-[200px] rounded-2xl p-3  flex items-center justify-center flex-col shadow-amber-100 ' >

<h1>are you sure to delete....?</h1>

<div    className='mt-4' ><button   className='bg-red-500 py-1 px-4 rounded' onClick={deleteitem} >yes</button>   <button   className='bg-gray-500 py-1 px-4 rounded' onClick={close} > close</button></div>

     </div>

      
      </div>
    </>
  )
}

export default Deletepopup
