import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";
import style from '../Counter/Counter.module.css'

export default function Counter() {
    const count = useSelector(
        (state) => state.counter.count
    );


    const dispatch = useDispatch();

    return (
        <div>
            <h1>Redux Counter</h1>
            <h2>Count: {count}</h2>

            <button onClick={() => dispatch(increment()) }>
            increment
            </button>

            <button onClick={() => dispatch(decrement()) } >
                decrement
            </button>

            <button onClick={() => dispatch(reset()) } > 
                reset
            </button>

        </div>

        // <div className={style.wrapper}>
        //     <div className={style.card}>
        //         <h1 className={style.title}>Redux Counter</h1>
        //         <p className={style.label}>Current count</p>

        //         <h2 className={style.count}>{count}</h2>

        //         <div className={style.buttons}>

        //             <button className={style.btn} onClick={() => dispatch(increment())}>
        //                 + Increment
        //             </button>

        //             <button className={style.btn} onClick={() => dispatch(decrement())}>
        //                 − Decrement
        //             </button>
                    
        //             <button className={`${style.btn} ${style.reset}`} onClick={() => dispatch(reset())}>
        //                 Reset
        //             </button>
        //         </div>
        //     </div>
        // </div>


    )
}