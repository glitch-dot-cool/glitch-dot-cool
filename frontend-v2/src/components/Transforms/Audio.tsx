export type AudioProps = {
  src: string;
};

const Audio = ({ src }: AudioProps) => {
  return (
    <audio controls controlsList="nodownload">
      <source src={src} type="audio/mp3" />
    </audio>
  );
};

export default Audio;
