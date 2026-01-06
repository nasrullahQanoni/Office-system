function Navbar(props) {

let frinds = [
     { id: 101, name: "Ali" },
  { id: 102, name: "Sara" },
  { id: 103, name: "Reza" }, 
]
    // return (props.condition ? <h2>welcom {props.username} </h2> :
    //     <h2>please log in</h2>
    // )
    return(
     
        <>
    
        {/* <h1 className="text-red-600 sm:text-blue-500 text-center sm:text-5xl">logout</h1> */}
           <div className="flex justify-between bg-blue-600 h-20 flex-wrap ">
               <img src="./logo.jpg" alt="logo" />
               <h2 className="font-bold m-6">سیسیتم حسابداری</h2>
               <h2 className="font-bold m-6">شرکت تکنالوژی معلوماتی آیدیا افغان</h2> 



            </div>

             
         </>

    )
}

export default Navbar;