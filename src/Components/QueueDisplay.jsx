import React from "react"

function QueueDisplay ({queue,onupdateStatus,onRemove}) {
    const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "var(--warning)";
      case "serving":
        return "var(--success)";
      case "completed":
        return "var(--info)";
      default:
        return "var(--text)";
    }
} ;  
    return(
        
        <div className="queue-display">
          <h2>Current queue</h2>
          {queue.length === 0 ?( <p className="empty-queue">No Customer Data</p> 
        ): (
            <div className="queue-list">
                {queue.map((customer) => (
                    <div className="queue-item" key={customer.id}>
                        <div className="customer-info">
                            <h3>{customer.name}</h3>
                            <p>{customer.service}</p>
                            <span className="status"
                            style={{color: getStatusColor(customer.status)}}
                            >{customer.status}
                            </span>
                        </div>
                        <div className="action"> 
                            {customer.status === 'waiting' && (
                                <button className="serve-btn"
                                onClick={() => onupdateStatus(customer.id,"serving")}
                                >serve
                                </button>
                            )}
                             {customer.status === 'serving' && (
                                <span className="complete-btn"
                                onClick={() => onupdateStatus(customer.id,"completed")}
                                >serve
                                </span>
                            )}
                            <button className="removr-btn"
                            onClick={() => onRemove(customer.id)}>remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
          )}
        </div>
        
    )
}
export default QueueDisplay;