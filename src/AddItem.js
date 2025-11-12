import React from 'react'
import { FaPlus } from 'react-icons/fa';
import { useRef } from 'react';
const AddItem = ({newItem , setNewItem , handleSummit}) => {
    const inputRef = useRef()
  return (
     <form className='addForm' onSubmit={handleSummit}>
        <label htmlFor='additem'>Add item</label>
        <input
            autoFocus
            id = "additem"
            ref={inputRef}
            type = 'text'
            placeholder='Add  Item'
            required
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
        >
        </input>
        <button
            type='summit'
            aria-label='add item'
            onClick={() => inputRef.current.focus()}
        >
            <FaPlus/>
        </button>

     </form>
  )
}

export default AddItem