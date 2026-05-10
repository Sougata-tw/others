import { memo } from 'react';
import { Outlet } from 'react-router';
const DataRoute = () => {
  return (
    <div>
      <h2>Data Route</h2>
      <Outlet />
    </div>
  );
};
const DataChild = ()=>{
    return (
        <div>
            <h2>Data Child</h2>
        </div>
    )
}
export {DataChild};
export default memo(DataRoute);