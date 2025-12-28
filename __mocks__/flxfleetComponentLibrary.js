// __mocks__/flxfleetComponentLibrary.js
import React from "react";

export const AppButton = ({ children, ...props }) => <button {...props}>{children}</button>;

export const RowStack = ({ children, ...props }) => (
  <div style={{ display: "flex", flexDirection: "row" }} {...props}>
    {children}
  </div>
);
