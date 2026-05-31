'use client';

import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ChatWindow from '@/components/chat/ChatWindow';

export default function ChatPage() {
  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
      <Breadcrumbs />
      <ChatWindow />
    </div>
  );
}
