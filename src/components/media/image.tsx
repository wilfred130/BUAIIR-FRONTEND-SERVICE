export default function VideoThumbnail({ imageUrl }) {
  return (
    <div className="aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50">
      <img
        src={imageUrl}
        alt="Thumbnail"
        className="w-full h-full object-cover rounded-t-md"
      />
    </div>
  );
}
