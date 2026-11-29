"use client";

import styled from "styled-components";

export type BackdropProps = {
  visible: boolean;
  closeDrawer: () => void;
};

const Backdrop = ({ visible, closeDrawer }: BackdropProps) => {
  return <StyledBackdrop $visible={visible} onClick={closeDrawer} />;
};

export default Backdrop;

const StyledBackdrop = styled.div<{ $visible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
  opacity: ${(props) => (props.$visible ? "0.7" : "0")};
  pointer-events: ${(props) => (props.$visible ? "all" : "none")};
  transition: 0.2s ease-out all;
  z-index: 2;
`;
