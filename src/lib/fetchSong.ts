import {siteConfig}                                                            from "@/site";
import {basePath}                                                              from "@/site/runtime";
import {Song, SongInfo, STREAMING_SERVICES, StreamingServiceKey, YouTubeVideo} from "@/types";
import Papa                                                                    from "papaparse";
import React                                                                   from "react";

export const fetchSongInfo = async (
  setSongInfoMap: React.Dispatch<React.SetStateAction<Record<string, SongInfo> | null>>
) => {
  try {
    // 1. 2つのCSVを同時に安全に取得する
    const [songInfoRes, streamingRes] = await Promise.all([
      fetch(`${basePath}/songinfo.csv`),
      fetch(`${basePath}/streaming_list.csv`),
    ]);

    const [songInfoCsv, streamingCsv] = await Promise.all([
      songInfoRes.text(),
      streamingRes.text(),
    ]);

    // 2. CSVをパース
    const {data: songData} = Papa.parse<SongInfo>(songInfoCsv, {
      header: true,
      skipEmptyLines: true,
    });

    const {data: streamingData} = Papa.parse<Record<string, string>>(streamingCsv, {
      header: true,
      skipEmptyLines: true,
    });

    // 3. 基本となる songInfoObj を作成
    const songInfoObj: Record<string, SongInfo> = {};
    songData.forEach((info) => {
      if (info.title) {
        songInfoObj[info.title] = {
          ...info,
          streaming: {}, // 初期化
        };
      }
    });

    // 4. streaming_list.csv のデータをマスタキーと照合しながら統合
    streamingData.forEach((row) => {
      const title = row.title;
      if (!title || !songInfoObj[title]) return;

      const streamingMap: Partial<Record<StreamingServiceKey, string>> = {};

      // マスタ（STREAMING_SERVICES）に存在するキーのみを取り出して整理
      Object.keys(STREAMING_SERVICES).forEach((key) => {
        const serviceKey = key as StreamingServiceKey;
        const url = row[serviceKey];
        // 空文字や空白を除外して格納
        if (url && url.trim() !== "") {
          streamingMap[serviceKey] = url.trim();
        }
      });

      // 整理したストリーミングURL情報を格納
      songInfoObj[title].streaming = streamingMap;
    });

    // 5. データの統合完了後に State 更新
    setSongInfoMap(songInfoObj);
    console.log("All song data successfully loaded");

  } catch (error) {
    console.error("Failed to load song info or streaming list:", error);
  }
};


export const fetchSongs = async (
  songInfoMap: Record<string, SongInfo> | null,
  setSongs: React.Dispatch<React.SetStateAction<Song[]>>,
  setVideos: React.Dispatch<React.SetStateAction<Record<string, YouTubeVideo>>>
) => {

  try {
    const res = await fetch(`${basePath}/${siteConfig.assetDir}/songs.json`);
    const data = await res.json();

    const sortedSongs = [...data.songs].sort((a: Song, b: Song) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return (a.timestamp || 0) - (b.timestamp || 0);
    });
    const songsWithInfo = sortedSongs.map((song) => ({
      ...song,
      info: !(songInfoMap) || songInfoMap[song.title] || null,
    }));

    setSongs(songsWithInfo);
    setVideos(data.videos || {});
  } catch (error) {
    console.error("Failed to load songs.json:", error);
  }
};