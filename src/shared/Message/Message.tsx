import './messageStyles.scss';

interface MessageProps {
  type: 'error' | 'success' | 'info';
  children: React.ReactNode;
}

function Message({
  type = 'error',
  children
}: MessageProps) {
  const classMessage = 'message'
  return (
    <article
      className={`${classMessage} ${classMessage}--${type}`}
    >
      {children}
    </article>
  );
}

export default Message;