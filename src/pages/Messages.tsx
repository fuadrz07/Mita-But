import React, { useState } from 'react';
import { Search, ArrowLeft, MoreVertical, Check, X, Handshake, Currency } from 'lucide-react';
import { DUMMY_CHATS } from '../data';

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(DUMMY_CHATS[0]);
  const [showList, setShowList] = useState(true); // For mobile toggle

  const selectChat = (chat: any) => {
    setSelectedChat(chat);
    setShowList(false); // Hide list on mobile when a chat is selected
  };

  return (
    <main className="flex-1 flex w-full max-w-7xl mx-auto bg-surface-container-lowest h-[calc(100vh-80px)] overflow-hidden">
      
      {/* Left Panel: Chat List */}
      <aside className={`${showList ? 'flex' : 'hidden'} md:flex w-full md:w-1/3 flex-col border-r border-outline-variant bg-surface`}>
        <div className="p-4 border-b border-outline-variant bg-surface-bright">
          <h2 className="text-2xl font-bold text-on-surface">Pesan</h2>
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-3 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="Cari percakapan..." 
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {DUMMY_CHATS.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => selectChat(chat)}
              className={`p-4 flex items-start gap-4 border-b border-outline-variant cursor-pointer transition-colors ${selectedChat.id === chat.id ? 'bg-surface-variant' : 'hover:bg-surface-container-low'}`}
            >
              <div className="relative shrink-0">
                <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                {chat.active && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface"></span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-semibold text-on-surface truncate">{chat.name}</h3>
                  <span className="text-xs font-semibold text-on-surface-variant">{chat.time}</span>
                </div>
                <p className={`text-xs font-semibold mb-1 truncate ${chat.unread ? 'text-primary' : 'text-on-surface-variant'}`}>{chat.jobTitle}</p>
                <p className="text-sm text-on-surface-variant truncate">{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Right Panel: Chat Window */}
      <section className={`${!showList ? 'flex' : 'hidden'} md:flex flex-1 flex-col w-full h-full bg-surface-container-lowest relative`}>
        <header className="p-4 border-b border-outline-variant bg-surface flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-on-surface-variant p-2" onClick={() => setShowList(true)}>
              <ArrowLeft size={24} />
            </button>
            <img src={selectedChat.avatar} alt={selectedChat.name} className="w-12 h-12 rounded-full border border-outline-variant object-cover" />
            <div>
              <h2 className="text-sm font-semibold text-on-surface">{selectedChat.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-semibold bg-surface-container-high px-2 py-0.5 rounded text-on-surface-variant">{selectedChat.jobTitle}</span>
                {selectedChat.id === 'c1' && (
                  <span className="text-xs font-semibold text-secondary-container bg-[#fff1e8] px-2 py-0.5 rounded">Negosiasi Berjalan</span>
                )}
              </div>
            </div>
          </div>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
            <MoreVertical size={24} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-surface-container-lowest">
          <div className="flex justify-center">
            <span className="text-xs font-semibold text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">Hari Ini</span>
          </div>

          {selectedChat.id === 'c1' ? (
            <>
              {/* Message from Other */}
              <div className="flex gap-3 max-w-[85%] md:max-w-[70%]">
                <img src={selectedChat.avatar} className="w-8 h-8 rounded-full hidden md:block object-cover" alt="Avatar" />
                <div className="bg-surface-container-low p-4 rounded-xl rounded-tl-sm shadow-sm border border-outline-variant/30">
                  <p className="text-on-surface">Selamat pagi pak, untuk perbaikan pipa bocor di area dapur, setelah saya cek estimasinya sekitar Rp 300.000 karena ada part yang harus diganti.</p>
                  <span className="text-xs font-semibold text-on-surface-variant mt-2 block text-right">10:30</span>
                </div>
              </div>

              {/* Message from Me */}
              <div className="flex gap-3 max-w-[85%] md:max-w-[70%] ml-auto justify-end">
                <div className="bg-primary-container p-4 rounded-xl rounded-tr-sm shadow-sm">
                  <p className="text-on-primary-container">Wah, agak mahal ya mas. Bagaimana kalau Rp 200.000 saja? Saya langganan lho.</p>
                  <div className="flex items-center justify-end gap-1 mt-2">
                    <span className="text-xs font-semibold text-on-primary-container/80">10:40</span>
                  </div>
                </div>
              </div>

              {/* Negotiation Card */}
              <div className="flex gap-3 max-w-[90%] md:max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-secondary-container text-white flex items-center justify-center shrink-0 hidden md:flex">
                  <Handshake size={18} />
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl shadow-sm w-full overflow-hidden">
                  <div className="bg-surface-container-high p-4 border-b border-outline-variant flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Handshake className="text-secondary-container" size={20} />
                      <h4 className="text-sm font-semibold text-on-surface">Penawaran Harga Baru</h4>
                    </div>
                    <span className="text-xs font-semibold bg-[#e8eaf6] px-2 py-1 rounded text-on-surface-variant">Menunggu Respons</span>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-end mb-6">
                      <div>
                        <p className="text-xs font-semibold text-on-surface-variant mb-1">Harga Ditawarkan (Oleh Budi)</p>
                        <p className="text-2xl font-bold text-on-surface">Rp 250.000</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-on-surface-variant mb-1">Harga Awal</p>
                        <p className="text-on-surface-variant line-through">Rp 300.000</p>
                      </div>
                    </div>
                    <p className="text-on-surface-variant mb-6 italic border-l-2 border-secondary-container pl-3">"Gini aja pak, Rp 250.000 saya kerjakan sekarang biar cepat selesai. Part-nya lumayan mahal pak."</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <button className="h-12 border border-error text-error font-semibold rounded-lg hover:bg-error/5 flex items-center justify-center gap-2">
                        <X size={18} /> Tolak
                      </button>
                      <Link to={`/offer/${selectedChat.id}`} className="h-12 border border-secondary-container text-secondary-container font-semibold rounded-lg hover:bg-secondary-container/5 flex items-center justify-center gap-2">
                         Tawar Balik
                      </Link>
                      <button className="h-12 bg-primary text-on-primary font-semibold rounded-lg hover:bg-primary/90 flex items-center justify-center gap-2 shadow-sm">
                        <Check size={18} /> Terima Harga
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-on-surface-variant">Belum ada pesan baru.</div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-surface border-t border-outline-variant">
          <div className="flex items-end gap-3 max-w-4xl mx-auto">
            <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden focus-within:border-primary transition-all">
              <textarea 
                className="w-full p-3 resize-none outline-none text-base bg-transparent max-h-32 min-h-[48px]" 
                placeholder="Ketik pesan..." 
                rows={1}
              />
            </div>
            <button className="h-12 w-12 bg-primary text-on-primary rounded-full shrink-0 flex items-center justify-center hover:scale-95 transition-transform shadow-sm">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
