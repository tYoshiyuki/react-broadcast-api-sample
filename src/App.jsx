import React, { useState, useEffect } from 'react';
import { useBroadcast } from './hooks/useBroadcast';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { receivedData, send } = useBroadcast('app_sync_channel');

  // 他のタブからの通知を監視
  useEffect(() => {
    if (receivedData?.type === 'FORCE_UPDATE') {
      setIsModalOpen(true);
    }
  }, [receivedData]);

  const handleUpdate = () => {
    // 1. ここでサーバーへの保存などの処理を行う
    console.log("データを保存しました");

    // 2. 他のタブへ「更新したよ」と通知を送る
    send({ type: 'FORCE_UPDATE', user: 'Admin User' });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Broadcast Channel サンプル</h1>
      <p>このページを2つのタブで開いてください。</p>
      
      <button 
        onClick={handleUpdate} 
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        このタブで更新を実行
      </button>

      {/* シンプルなモーダル表示 */}
      {isModalOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h2>📢 他のタブで更新されました</h2>
            <p>最新のデータを反映するために再読み込みしてください。</p>
            <button onClick={() => window.location.reload()}>今すぐ更新</button>
            <button onClick={() => setIsModalOpen(false)} style={{ marginLeft: '10px' }}>閉じる</button>
          </div>
        </div>
      )}
    </div>
  );
}

// インラインスタイル
const modalOverlayStyle = {
  position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
  backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center'
};
const modalContentStyle = {
  backgroundColor: '#fff', padding: '40px', borderRadius: '10px', color: '#333'
};

export default App;