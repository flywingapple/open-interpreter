## 1. 架构设计
```mermaid
graph TD
    A["Frontend (React)"] --> B["Game Loop (requestAnimationFrame)"]
    B --> C["State Manager (React Hooks)"]
    C --> D["Input Handler (Keyboard Events)"]
    C --> E["Physics & Collision"]
    C --> F["Renderer (DOM + CSS)"]
```
纯前端单页面应用，无后端依赖。使用 React 驱动，配合原生的 `requestAnimationFrame` 维护高帧率的游戏逻辑循环。

## 2. 技术说明
- **前端框架**：React@18 + Vite (TypeScript)
- **样式方案**：Tailwind CSS，配置 `image-rendering: pixelated` 以保持像素画面的锐利。
- **游戏引擎/渲染**：
  - 基于 React 的组件化渲染（DOM + CSS 绝对定位）。
  - 使用自定义 Hook (`useGameLoop`) 封装 `requestAnimationFrame`。
  - 角色动画使用 CSS Sprite Sheet 配合 `background-position` 和 `steps()` 实现纯正的像素帧动画。

## 3. 路由/视图定义
单页应用，无多页面路由，根据 React State (`gameState`) 渲染不同视图：
| 视图状态 | 用途 |
|-------|---------|
| `MENU` | 游戏启动界面，显示操作说明 |
| `PLAYING` | 游戏进行中，渲染战斗场景与血条 |
| `GAMEOVER` | 战斗结束，展示胜利者与重开选项 |

## 4. 数据模型
游戏核心状态定义如下：
```typescript
type GameState = 'MENU' | 'PLAYING' | 'GAMEOVER';
type ActionState = 'IDLE' | 'WALK' | 'ATTACK' | 'DEFEND' | 'HIT' | 'DEAD';

interface PlayerState {
  x: number;            // X 轴位置
  y: number;            // Y 轴位置 (若加入跳跃可扩展)
  hp: number;           // 当前血量
  maxHp: number;        // 最大血量
  action: ActionState;  // 当前动作状态
  facing: 'LEFT' | 'RIGHT'; // 朝向
  width: number;        // 碰撞盒宽度
  height: number;       // 碰撞盒高度
  isAttacking: boolean; // 是否在攻击判定帧
  isDefending: boolean; // 是否处于防御状态
}

interface GameContext {
  gameState: GameState;
  player1: PlayerState;
  player2: PlayerState;
  winner: 1 | 2 | null;
}
```

## 5. 核心逻辑 (Physics & Collision)
- **输入处理**：使用一个按键映射表监听 `keydown` 和 `keyup`，实时更新操作意图。
- **状态机**：每个 Player 维护自己的有限状态机 (FSM)，例如从 `IDLE` -> `ATTACK` -> 持续一定帧数 -> 产生 `HITBOX` 判定 -> 返回 `IDLE`。
- **碰撞检测**：简单的 AABB (Axis-Aligned Bounding Box) 一维或二维矩形碰撞。如果攻击方的 Hitbox 与受击方的 Hurtbox 重叠，且受击方未处于 `DEFEND` 状态，则扣除 `hp`，进入 `HIT` 僵直状态。
