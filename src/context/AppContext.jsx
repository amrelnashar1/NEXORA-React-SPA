
import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
const [visitorName, setVisitorName] = useState("");
const [messageCount, setMessageCount] = useState(0);

const submitMessage = (name) => {
    setVisitorName(name);
    setMessageCount((count) => count + 1);
};

return (
    <AppContext.Provider
    value={{ visitorName, messageCount, submitMessage }}
    >
    {children}
    </AppContext.Provider>
);
}

export function useAppContext() {
    return useContext(AppContext);
}
