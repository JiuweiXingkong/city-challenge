import { Task } from '../models/Task.js';

export async function initData(req, res) {
  try {
    const count = await Task.countDocuments();
    if (count > 0) {
      return res.json({ message: 'Data already initialized', tasks: count });
    }

    const sampleTasks = [
      {
        taskId: 1,
        title: '城市起点',
        description: '欢迎来到城市定向挑战赛！找到起点的雕塑。',
        question: '雕塑基座上刻着的年份是多少？',
        answers: ['1998', '1998年'],
        hints: ['在雕塑底座四周寻找', '年份在西南侧'],
        location: { name: '市政广场', coordinates: { lat: 31.2304, lng: 121.4737 } },
        nextTaskId: 2
      },
      {
        taskId: 2,
        title: '文化地标',
        description: '前往城市图书馆，找到入口处的铜牌。',
        question: '铜牌上“知识”的英文单词是什么？',
        answers: ['knowledge'],
        hints: ['入口右侧的墙上', '铜牌靠近门把手位置'],
        location: { name: '城市图书馆', coordinates: { lat: 31.231, lng: 121.48 } },
        nextTaskId: 3
      },
      {
        taskId: 3,
        title: '终点钟楼',
        description: '到达钟楼，观察钟面上的符号。',
        question: '钟面上第三个符号对应的字母是？',
        answers: ['C', 'c'],
        hints: ['从左到右数第三个', '字母对应罗马符号C'],
        location: { name: '旧城钟楼', coordinates: { lat: 31.229, lng: 121.47 } },
        nextTaskId: null
      }
    ];

    const inserted = await Task.insertMany(sampleTasks);
    res.json({ message: 'Initialized', tasks: inserted.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to initialize data' });
  }
}
