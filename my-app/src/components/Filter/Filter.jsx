import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../../redux/filterSlice.js";

import css from "./Filter.module.css";

function Filter() {
  const dispatch = useDispatch();

  const filter = useSelector(state => state.filter);

  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search..."
      value={filter}
      onChange={e => dispatch(setFilter(e.target.value))}
    />
  );
}

export default Filter;