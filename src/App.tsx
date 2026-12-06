import { IS_STAGE } from './live/page';
import { StageFrame } from './live/StageFrame';
import { Dashboard } from './live/Dashboard';
import { useGame } from './game/useGame';
import { GameStage } from './game/GameStage';
import { HidePanel, SimPanel } from './game/parts';

export default function App() {
  const game = useGame();

  // Trang cho TikTok LIVE Studio: chỉ có màn hình game
  if (IS_STAGE) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <StageFrame>
          <GameStage game={game} />
        </StageFrame>
      </div>
    );
  }

  // Trang điều khiển
  return (
    <Dashboard
      status={game.status}
      channelName={game.channelName}
      voiceWho={game.voiceWho}
      autoLive={{ durationMs: 90_000, comment: () => (Math.random() < 0.4 ? 'me' : 'đi chơi thôi') }}
      extra={
        <div className="space-y-3 rounded-2xl bg-slate-900 p-4">
          <div className="text-sm font-bold text-white">Sân bay: giả lập + ẩn tên</div>
          <SimPanel />
          <HidePanel />
          <p className="text-xs text-slate-400">Trên trang stage: phím D bật bảng giả lập, phím M tắt/bật nhạc.</p>
        </div>
      }
      preview={
        <StageFrame maxHeight={720}>
          <GameStage game={game} />
        </StageFrame>
      }
    />
  );
}
