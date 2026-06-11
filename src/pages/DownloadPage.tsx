import { useState, useEffect } from 'react';
import { Smartphone, QrCode, ArrowDown, CheckCircle, Apple, Smartphone as Android } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function DownloadPage() {
  const [url, setUrl] = useState('');

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 pb-24">
      <div className="p-6">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
            <Smartphone className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">下载到手机</h1>
          <p className="text-gray-500">将记账应用添加到您的手机桌面</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <QrCode className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">扫码下载</h3>
              <p className="text-sm text-gray-500">使用手机浏览器扫描二维码</p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center border-2 border-gray-200">
              <QRCodeSVG value={url} size={160} level="H" />
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-400 font-mono truncate">{url}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">iOS 设备</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Apple className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">使用 Safari 打开</h4>
                <p className="text-sm text-gray-500">在 iPhone 或 iPad 上使用 Safari 浏览器访问此页面</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <ArrowDown className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">点击分享按钮</h4>
                <p className="text-sm text-gray-500">点击底部工具栏的分享图标</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">添加到主屏幕</h4>
                <p className="text-sm text-gray-500">选择"添加到主屏幕"选项</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Android 设备</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Android className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">使用 Chrome 打开</h4>
                <p className="text-sm text-gray-500">在 Android 设备上使用 Chrome 浏览器访问此页面</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <ArrowDown className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">点击菜单按钮</h4>
                <p className="text-sm text-gray-500">点击右上角的三点菜单图标</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">添加到主屏幕</h4>
                <p className="text-sm text-gray-500">选择"添加到主屏幕"选项</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-100">
          <p className="text-sm text-amber-700">
            提示：此应用是一个渐进式 Web 应用 (PWA)，可以直接添加到手机桌面使用，无需从应用商店下载。
          </p>
        </div>
      </div>
    </div>
  );
}