import React from 'react'

// const Chart = (props) => {
//   return (
//     <div>
//         {props.children}
//     </div>
//   )
// }


// childrens in props by destructuring
const Chart = ({children}) => {
  return (
    <div>
        {children}
    </div>
  )
}

export default Chart