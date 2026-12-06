/* eslint-disable @next/next/no-img-element */
export function AdminLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <img src="/brand/mld-mark.png" alt="MLD" style={{ height: 56, width: 'auto' }} />
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontWeight: 600, fontSize: 18 }}>MLD Studio</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>Website content · 网站内容管理</div>
      </div>
    </div>
  )
}

export function AdminIcon() {
  return <img src="/brand/mld-mark.png" alt="MLD" style={{ height: 22, width: 'auto' }} />
}
