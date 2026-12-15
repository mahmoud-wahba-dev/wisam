import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HERO_LIFT } from "./3d-card-lift";

const MouseEnterContext = createContext(false);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const CardContainer = ({ children, className, containerClassName }) => {
  const containerRef = useRef(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);

  const handleMouseMove = (event) => {
    if (!containerRef.current || prefersReducedMotion()) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = (event.clientX - left - width / 2) / 25;
    const y = (event.clientY - top - height / 2) / 25;
    containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };

  const handleMouseEnter = () => {
    if (prefersReducedMotion()) return;
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    setIsMouseEntered(false);
    containerRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  return (
    <MouseEnterContext.Provider value={isMouseEntered}>
      <div
        className={cn("flex w-full", containerClassName)}
        style={{ perspective: "1000px" }}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            "relative flex w-full transition-all duration-200 ease-linear",
            className
          )}
          style={{ transformStyle: "preserve-3d" }}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
};

export const CardBody = ({ as: Tag = "div", children, className, ...rest }) => (
  <Tag
    className={cn(
      "[transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]",
      className
    )}
    {...rest}
  >
    {children}
  </Tag>
);

export const CardItem = ({
  as: Tag = "div",
  children,
  className,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  ...rest
}) => {
  const ref = useRef(null);
  const isMouseEntered = useContext(MouseEnterContext);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.transform = isMouseEntered
      ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
      : "translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
  }, [isMouseEntered, translateX, translateY, translateZ, rotateX, rotateY, rotateZ]);

  return (
    <Tag
      ref={ref}
      className={cn("transition duration-200 ease-linear", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
};

/**
 * A card whose whole visible surface (background, corners, shadow and
 * content) lifts and tilts as one piece, like the hero cards. Put the
 * card's look in `surfaceClassName`; `as`, `className` and the other props
 * go to the outer element (the link or article). `lift` picks the hover
 * pose (`HERO_LIFT` or `MIRROR_LIFT` from ./3d-card-lift).
 */
export const LiftCard = ({
  as,
  lift = HERO_LIFT,
  children,
  className,
  surfaceClassName,
  containerClassName,
  ...rest
}) => (
  // The hovered card is raised so its lifted surface paints over its neighbours.
  <CardContainer
    containerClassName={cn("relative hover:z-10", containerClassName)}
    className="h-full"
  >
    <CardBody
      as={as}
      className={cn("group relative flex w-full rounded-3xl", className)}
      {...rest}
    >
      <CardItem
        {...lift}
        className={cn(
          "flex w-full flex-col rounded-3xl transition-[transform,box-shadow] group-hover:shadow-2xl group-hover:shadow-black/40",
          surfaceClassName
        )}
      >
        {children}
      </CardItem>
    </CardBody>
  </CardContainer>
);
