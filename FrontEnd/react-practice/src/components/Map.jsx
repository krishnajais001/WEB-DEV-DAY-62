import React from 'react'

export default function Map({users}) {
  return (
    <div>
        {users.map((user , index)=>{
            return (
                    <div> 
                    <h1 key={user.id} key2={user.name}> {user.id} :{user.name} </h1>
                    </div>
                    )
        })}
    </div>
  )
}