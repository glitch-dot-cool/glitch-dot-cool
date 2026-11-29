export type AudioProps = {
  src: string;
};

export const Audio = ({ src }: AudioProps) => {
  return (
    <audio controls controlsList="nodownload">
      <source src={src} type="audio/mp3" />
    </audio>
  );
};
