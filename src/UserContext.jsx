import { createContext, useContext } from "react";
import { useState } from "react";

const UserProvider = createContext();
const UserContext = ({ children }) => {
  const [userinfo, setUserInfo] = useState(null);
  return (
    <UserProvider.Provider vlaue={{ userinfo, setUserInfo }}>
      {children}
    </UserProvider.Provider>
  );
};
export default UserContext;
export const useUserContext = () => UserContext(UserProvider);
