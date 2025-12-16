import { createContext, ReactNode } from "react";

export type ContextValues = {
  color: string;
}

const initialValues: ContextValues = {
  color: ""
}

export const AContext = createContext<ContextValues>(initialValues)

const AProvider = ({children}: {children: ReactNode}) => {

  const value:ContextValues = {
    color: "red"
  }

  return (
    <AContext.Provider value={value}>
      {children}
    </AContext.Provider>
  )
}

export default AProvider;