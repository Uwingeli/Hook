import React, { useState, useEffect} from 'react';

function Effect() {
    const [count, setCount] = useState(0);
        useEffect(() => {
            document.title = `Count: ${count}`;
        });


    function addCount() {
        setCount(oldcount => oldcount + 1);
    }
    function subtractCount() {
        setCount(oldcount => oldcount - 1);
    }

    return (
        <>
            <p>Count: {count}</p>
            <button className="bg-green-500 text-white py-1 px-1 rounded mt-5 border-2" onClick={addCount}>Add Count</button>
            <button className="bg-red-500 text-white py-1 px-1 rounded mt-5 border-2" onClick={subtractCount}>Substract Count</button>
           
        </>

    );
}

export default Effect;
