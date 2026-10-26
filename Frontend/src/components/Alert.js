import React from 'react'

 export default function Alert(props) {
  return (
  <div style={{height:"50px"}}>

    { props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
  <strong>{props.alert.type}</strong> : {props.alert.msg}
  {/* // <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button> */}
</div>}
</div>
  ) 
 }
    //  props.alert && (
    //   <div
    //     className={`alert alert-${props.alert.type}`}
    //     style={{
    //       textAlign:"center",
    //       position: "fixed",
    //       top: "20px",
    //       left: "50%",
    //       transform: "translateX(-50%)",
    //       zIndex: "1050",
    //       minWidth: "300px",
    //       borderRadius:"22px",
    //       padding:"10px"
    //     }}
    //   >
    //     <strong>{props.alert.type}</strong> : {props.alert.msg}
    //   </div>
    //  )
    // );
    

 
