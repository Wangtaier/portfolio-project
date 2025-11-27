// 接收父组件传递的项目数据（props）
export default function ProjectCard({ project }) {
  return (
    // 卡片样式：边框、圆角、内边距、阴影（ hover时阴影加深）
    <div className="border rounded-lg p-4 m-2 w-64 shadow hover:shadow-lg transition-shadow">
      <h3 className="font-bold text-lg mb-2">{project.title}</h3>
      <p className="text-gray-600 mb-3">{project.description}</p >
      {/* 项目链接，新窗口打开 */}
      <a href= "_blank" rel="noreferrer" className="text-blue-500 hover:underline">
        查看项目
      </a >
    </div>
  );
}