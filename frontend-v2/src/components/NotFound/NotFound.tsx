"use client";

import styled from "styled-components";

import { Head } from "@/components/Layout";
import { noise1, noise2, flicker } from "@/design-system/Animations/animations";
import { Button } from "@/design-system/Button/Button";
import { Flex } from "@/design-system/Flex/Flex";

export const NotFound = () => {
  const goBack = () => {
    if (typeof window !== "undefined") {
      window.history.back();
    }
  };

  return (
    <>
      <Head title="404" />
      <Container direction="column" justify="center" align="center">
        <Glitchy data-text="Sorry - this page doesn't -----.">
          Sorry - this page doesn&apos;t exist.
        </Glitchy>
        <Repeater>but what does it mean to exist, anyway?</Repeater>
        <br />
        <Button onClick={goBack}>Go Back</Button>
      </Container>
    </>
  );
};

const Container = styled(Flex)`
  height: calc(50vh - 200px);
  margin-top: calc(50vh - 200px);
  text-align: center;
`;

const Glitchy = styled.h1`
  position: relative;
  color: rgba(0, 0, 0, 0);

  &::before,
  &::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: black;
  }

  &::before {
    left: 3px;
    text-shadow: 3px 0 ${(props) => props.theme.colors.valid};
    animation: ${noise1} 0.35s infinite linear alternate-reverse;
  }

  &::after {
    left: -3px;
    text-shadow: -3px 0 ${(props) => props.theme.colors.invalid};
    animation: ${noise2} 0.55s infinite linear alternate-reverse;
  }
`;

const Repeater = styled.p`
  animation: ${flicker} 0.5s;
  max-width: 100%;
`;
