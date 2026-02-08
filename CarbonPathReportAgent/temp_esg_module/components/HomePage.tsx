import React from 'react';
import type { View } from '../types';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, buttonText, onClick }) => (
  <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 flex flex-col overflow-hidden transform hover:-translate-y-1.5 transition-transform duration-300 group">
    <div className="p-6">
      <div className="flex items-center mb-4">
        <div className="bg-green-100 p-3 rounded-full mr-4">
          <i className={`${icon} text-2xl text-green-700 fa-fw`}></i>
        </div>
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
      </div>
      <p className="text-gray-600 mb-6 flex-grow">{description}</p>
    </div>
    <div className="p-4 bg-gray-50/70 mt-auto">
      <button
        onClick={onClick}
        className="w-full px-4 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      >
        {buttonText} &rarr;
      </button>
    </div>
  </div>
);

interface HomePageProps {
  setActiveView: (view: View) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveView }) => {
  const handleScrollToTools = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const toolsSection = document.getElementById('tools');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-fade-in space-y-16">
      <section className="text-center py-12 md:py-16 bg-white rounded-2xl shadow-xl border border-gray-200/60">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">
            AI 驅動的 ESG 報告與 TCFD 模擬平台
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            從重大議題分析、TCFD 情境模擬到 AI 輔助報告生成，我們提供您在永續發展領域取得卓越成就所需的全方位工具。
          </p>
          <a
            href="#tools"
            onClick={handleScrollToTools}
            className="inline-block px-8 py-4 bg-green-600 text-white font-bold rounded-full text-lg hover:bg-green-700 transition-transform transform hover:scale-105 duration-300 shadow-lg"
          >
            探索我們的工具
          </a>
        </div>
      </section>

      <section id="tools" className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">四大核心模組</h2>
          <div className="mt-2 h-1.5 w-24 bg-green-500 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard
            icon="fa-solid fa-gauge-high"
            title="專案儀表板"
            description="一站式管理您的 ESG 報告進度，即時掌握各模組完成狀況與關鍵風險指標。"
            buttonText="查看進度"
            onClick={() => setActiveView('dashboard')}
          />
          <FeatureCard
            icon="fa-solid fa-sitemap"
            title="重大議題編輯器"
            description="一個互動式工具，用於鑑別、評估與管理您的重大性議題，並繪製出專業的重大性矩陣圖。"
            buttonText="管理重大議題"
            onClick={() => setActiveView('materiality')}
          />
          <FeatureCard
            icon="fa-solid fa-pen-to-square"
            title="報告書編輯器"
            description="一個強大的 AI 協作工具。引導您完成數據收集，並利用 AI 快速生成、潤飾與分析報告書內容，產出高品質的揭露文件。"
            buttonText="進入編輯器"
            onClick={() => setActiveView('editor')}
          />
          <FeatureCard
            icon="fa-solid fa-scale-balanced"
            title="法規標準對照"
            description="一個動態的知識庫，幫助您快速對照 GRI、TCFD 等國際準則與台灣在地法規，確保您的報告內容完整且合規。"
            buttonText="探索法規庫"
            onClick={() => setActiveView('regulations')}
          />
          <FeatureCard
            icon="fa-solid fa-smog"
            title="溫室氣體盤查"
            description="整合範疇一與範疇二的碳排放盤查，支援雙重報告與 AI 係數匹配。"
            buttonText="開始盤查"
            onClick={() => setActiveView('carbon_inventory')}
          />
          <FeatureCard
            icon="fa-solid fa-cloud-sun-rain"
            title="TCFD 模擬器"
            description="依循 TCFD 框架，系統性地引導您進行氣候風險與機會的情境分析，並生成符合揭露建議的策略報告。"
            buttonText="開始模擬"
            onClick={() => setActiveView('tcfd')}
          />
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-lg border border-gray-200/80">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">關於 CarbonPath 平台</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <i className="fa-solid fa-circle-info text-2xl text-blue-500 mt-1 mr-4"></i>
                <div>
                  <h3 className="text-xl font-semibold text-gray-700">平台目的</h3>
                  <p className="text-gray-600 mt-1">一個專業的 ESG 報告平台，旨在引導使用者透過 AI 輔助，完成重大議題分析、TCFD 情境模擬與數據收集，最終產出高品質的永續報告書。</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="fa-solid fa-triangle-exclamation text-2xl text-yellow-500 mt-1 mr-4"></i>
                <div>
                  <h3 className="text-xl font-semibold text-gray-700">免責聲明</h3>
                  <p className="text-gray-600 mt-1">本網站所有由 AI 產生的內容，均為根據您提供的資訊所生成的初步建議與草案，僅供學習與參考目的。所有產出不具備任何法律效力，亦不構成任何形式的認證或合規保證。在正式導入任何管理程序前，建議諮詢專業顧問。</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg border border-gray-200/80">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">聯絡我</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="fa-solid fa-user text-xl text-gray-500 w-8 text-center mr-3"></i>
                <span className="text-gray-700">Jon Chang</span>
              </div>
              <div className="flex items-center">
                <i className="fa-solid fa-envelope text-xl text-gray-500 w-8 text-center mr-3"></i>
                <span className="text-gray-700">jonchang1980@gmail.com</span>
              </div>
              <div className="flex items-center">
                <i className="fa-brands fa-line text-2xl text-gray-500 w-8 text-center mr-3"></i>
                <span className="text-gray-700">LINE ID: jonchang54</span>
              </div>
              <div className="flex items-center">
                <i className="fa-solid fa-robot text-xl text-gray-500 w-8 text-center mr-3"></i>
                <a
                  href="https://carbonpath-ai-42521397234.us-west1.run.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 hover:underline transition-colors"
                >
                  Carbon AI 顧問
                  <i className="fa-solid fa-arrow-up-right-from-square text-xs ml-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};