function OpenEditorTarget() {
  return (
    <div
      style={{
        padding: 18,
        borderRadius: 12,
        border: '1px solid #ffd591',
        background: '#fff7e6',
      }}
    >
      页面右下角会出现调试开关。开启后点击组件，可以快速定位并打开源码。
    </div>
  )
}

export default function App() {
  return (
    <main style={{ maxWidth: 760, margin: '40px auto', font: '16px/1.6 sans-serif' }}>
      <h1>@open-editor/vite</h1>
      <p>
        这个插件会在页面里提供一个切换按钮，进入检查状态后，你可以通过点击组件快速找到源码。
      </p>
      <OpenEditorTarget />
    </main>
  )
}
