import React from "react";
export default function DrugInfo({result}){
  if(!result){
    return result
  }
  
    const containerStyle = {
    maxWidth: 400,
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  };

  const thStyle = {
    padding: "20px ",
    borderBottom: "1px solid ",
    textAlign: "left",
    backgroundColor: "#394b74ff",
    color: "white",
    display:"inline"
  };

  const tdStyle = {
    padding: "12px 70px",
    borderBottom: "1px solid #ddd",
    textAlign: "center",
    
  };

  const evenRowStyle = {
    backgroundColor: "#f9f9f9",
  };

  const hoverRowStyle = {
    backgroundColor: "#e0e7ff",
  };

    return(
        <div className="container" style={containerStyle}>
         <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={{ padding: "10px", backgroundColor: "#394b74ff", color: "white" }}>
            Drug Name
          </th>
          <th style={{ padding: "10px", backgroundColor: "#394b74ff", color: "white" }}>
            Price
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th> <h4>{result.DrugName}</h4></th>

          <th> {result.PRICE}</th>
        </tr>
        
      </tbody>
    </table>
        </div>
        
    )
} 