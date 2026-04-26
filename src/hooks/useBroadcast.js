import { useEffect, useRef, useState } from 'react';

export const useBroadcast = (channelName) => {
  const [receivedData, setReceivedData] = useState(null);
  const channelRef = useRef(null);

  useEffect(() => {
    // チャンネルの生成
    const channel = new BroadcastChannel(channelName);
    channelRef.current = channel;

    // 受信イベントの設定
    channel.onmessage = (event) => {
      setReceivedData(event.data);
    };

    // コンポーネントが消える時にチャンネルを閉じる
    return () => {
      channel.close();
    };
  }, [channelName]);

  // メッセージ送信用の関数
  const send = (data) => {
    if (channelRef.current) {
      channelRef.current.postMessage(data);
    }
  };

  return { receivedData, send };
};