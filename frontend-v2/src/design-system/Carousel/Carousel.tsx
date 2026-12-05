"use client";

import {
  Children,
  isValidElement,
  useReducer,
  type ReactNode,
} from "react";
import styled from "styled-components";
import { useSwipeable } from "react-swipeable";

import { TransportChevron } from "./TransportChevron";

const getOrder = ({
  index,
  pos,
  numItems,
}: {
  index: number;
  pos: number;
  numItems: number;
}) => {
  return index - pos < 0 ? numItems - Math.abs(index - pos) : index - pos;
};

const NEXT = "NEXT";
const PREV = "PREV";

type CarouselDirection = typeof NEXT | typeof PREV;

type CarouselState = {
  pos: number;
  sliding: boolean;
  dir: CarouselDirection;
};

type CarouselAction =
  | { type: typeof PREV; numItems: number }
  | { type: typeof NEXT; numItems: number }
  | { type: "stopSliding" }
  | { type: "reset" };

const initialState: CarouselState = { pos: 0, sliding: false, dir: NEXT };

export type CarouselProps = {
  children: ReactNode;
};

export const Carousel = ({ children }: CarouselProps) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const numItems = Children.count(children);

  const slide = (dir: CarouselDirection) => {
    dispatch({ type: dir, numItems });
    setTimeout(() => {
      dispatch({ type: "stopSliding" });
    }, 50);
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => slide(NEXT),
    onSwipedRight: () => slide(PREV),
    trackMouse: true,
  });

  return (
    <>
      <StyledCarousel {...handlers}>
        <TransportChevron type={PREV} onClick={() => slide(PREV)} />
        <Wrapper>
          <CarouselContainer $dir={state.dir} $sliding={state.sliding}>
            {Children.map(children, (child, index) => {
              return (
                <CarouselItem
                  key={isValidElement(child) ? child.key : index}
                  $order={getOrder({ index, pos: state.pos, numItems })}
                >
                  {child}
                </CarouselItem>
              );
            })}
          </CarouselContainer>
        </Wrapper>
        <TransportChevron type={NEXT} onClick={() => slide(NEXT)} />
      </StyledCarousel>
      <CarouselIndicators>
        {Children.map(children, (_, index) => {
          return <Circle key={index} $index={index} $current={state.pos} />;
        })}
      </CarouselIndicators>
    </>
  );
};

function reducer(state: CarouselState, action: CarouselAction): CarouselState {
  switch (action.type) {
    case "reset":
      return initialState;
    case PREV:
      return {
        ...state,
        dir: PREV,
        sliding: true,
        pos: state.pos === 0 ? action.numItems - 1 : state.pos - 1,
      };
    case NEXT:
      return {
        ...state,
        dir: NEXT,
        sliding: true,
        pos: state.pos === action.numItems - 1 ? 0 : state.pos + 1,
      };
    case "stopSliding":
      return { ...state, sliding: false };
    default:
      return state;
  }
}

const StyledCarousel = styled.div`
  display: flex;
  align-items: center;
`;

const CarouselContainer = styled.div<{
  $dir: CarouselDirection;
  $sliding: boolean;
}>`
  display: flex;
  transition: ${(props) => (props.$sliding ? "none" : "transform 0.35s ease")};
  transform: ${(props) => {
    if (!props.$sliding) return "translateX(calc(-100% - 24px))";
    if (props.$dir === PREV) return "translateX(-200%)";
    return "translateX(0%)";
  }};

  @media (max-width: 1100px) {
    transform: ${(props) => {
      if (!props.$sliding) return "translateX(calc(-100% - 15px))";
      if (props.$dir === PREV) return "translateX(-200%)";
      return "translateX(0%)";
    }};
  }
`;

const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
  display: grid;
  margin: 2rem;
  grid-template-columns: repeat(auto-fill, minmax(40rem, 1fr));

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    grid-template-columns: repeat(1, 100%);
  }

  @media only screen and (max-width: 1100px) {
    margin: 0;
  }
`;

const CarouselItem = styled.div<{ $order: number }>`
  flex: 1 0 100%;
  flex-basis: 100%;
  margin-right: 16px;
  order: ${(props) => props.$order};

  will-change: transform, opacity, box-shadow;
  transform: scale(0.93) translate(-7px, 0px);
  transition:
    0.1s ease transform,
    0.1s ease opacity,
    0.1s ease box-shadow;

  &:hover {
    transform: scale(0.95) translate(-5px, -3px);
    box-shadow:
      9px 9px 0px ${(props) => props.theme.colors.box_shadow},
      6px 6px 0px ${(props) => props.theme.colors.box_shadow},
      3px 3px 0px ${(props) => props.theme.colors.box_shadow};
  }

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    flex-basis: 95vw;
    transform: scale(1) translate(-10px, 0px);
  }
`;

const Circle = styled.div<{ $index: number; $current: number }>`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${({ theme, $index, $current }) =>
    $index === $current ? theme.colors.scale_1 : theme.colors.scale_3};

  &:not(:last-child) {
    margin-right: 3px;
  }
`;

const CarouselIndicators = styled.div`
  display: flex;
  justify-content: center;

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    margin-top: 2rem;
  }
`;
