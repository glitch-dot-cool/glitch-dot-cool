export type VideoProps = {
  src: string;
};

export const Video = ({ src }: VideoProps) => {
  return (
    <video width="100%" height="auto" controls>
      <source src={src} type="video/mp4" />
    </video>
  );
};
