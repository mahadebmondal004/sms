import React from 'react';
import { Sparkles, ChevronRight, Bookmark, MessageSquare, Calendar } from 'lucide-react';

export default function CampusBuzz({
  posts,
  newPostText,
  setNewPostText,
  newPostCategory,
  setNewPostCategory,
  handleAddPost
}) {
  return (
    <div className="grid grid-cols-3 gap-8">
      {/* Social Posts Feed */}
      <div className="col-span-2 space-y-6">
        {/* Creator Card */}
        <div className="glass-panel p-6 border-slate-850">
          <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-400" /> Share dynamic update on School Wall Feed
          </h4>
          <form onSubmit={handleAddPost} className="space-y-4">
            <textarea 
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="Publish upcoming sports schedules, timetable updates, exams announcement, or events updates..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-amber-600 h-24 resize-none"
            />
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Post Category:</span>
                <select 
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="Announcement">Announcement 📢</option>
                  <option value="Event">Event 📅</option>
                  <option value="Timetable">Timetable 🕰️</option>
                </select>
              </div>

              <button 
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-6 py-2 rounded-xl transition shadow-md shadow-amber-600/10 flex items-center gap-1"
              >
                Post to Wall <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Feed List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="glass-panel p-6 border-slate-850 relative">
              {post.pinned && (
                <span className="absolute top-4 right-4 bg-amber-900/60 text-amber-300 border border-amber-800 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Bookmark className="w-3 h-3 fill-amber-300" /> Pinned Post
                </span>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-400 border border-slate-700">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{post.author}</h4>
                  <span className="text-[10px] text-amber-400 font-semibold">{post.role} • <span className="text-slate-500 font-normal">{post.date}</span></span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">{post.content}</p>

              <div className="flex items-center gap-4 border-t border-slate-850 pt-4 text-[10px] text-slate-500 font-semibold">
                <button className="hover:text-amber-400 transition flex items-center gap-1">
                  ❤️ Like ({post.likes})
                </button>
                <button className="hover:text-amber-400 transition flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> Comments
                </button>
                <span className="px-2 py-0.5 bg-slate-900 text-slate-400 rounded-lg ml-auto">
                  #{post.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar widgets */}
      <div className="space-y-6">
        {/* Upcoming Events Calendar widget */}
        <div className="glass-panel p-6 border-slate-850">
          <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-amber-400" /> Academic Calendar
          </h4>
          <div className="space-y-4">
            <div className="flex gap-3 text-xs">
              <div className="bg-amber-950/60 text-amber-300 border border-amber-900 rounded-xl w-12 h-12 flex flex-col items-center justify-center font-bold">
                <span>12</span>
                <span className="text-[9px] uppercase">Nov</span>
              </div>
              <div>
                <h5 className="font-bold text-slate-200">Annual Sports Day</h5>
                <p className="text-[10px] text-slate-500 mt-0.5">Location: Main Ground, DPS East</p>
              </div>
            </div>

            <div className="flex gap-3 text-xs">
              <div className="bg-yellow-950/60 text-yellow-300 border border-yellow-900 rounded-xl w-12 h-12 flex flex-col items-center justify-center font-bold">
                <span>28</span>
                <span className="text-[9px] uppercase">Dec</span>
              </div>
              <div>
                <h5 className="font-bold text-slate-200">Winter Recess Commences</h5>
                <p className="text-[10px] text-slate-500 mt-0.5">Duration: 10 Days holiday session</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
