import { useState, useEffect, createContext } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
	const [auth, setAuth] = useState({
		// token: localStorage.getItem("token"),
		// user: localStorage.getItem("user"),
	});
	return (
		<AuthContext.Provider value={{ auth, setAuth }}>
			{children}
		</AuthContext.Provider>
	);
};
export { AuthProvider };

export default AuthContext;
