let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;
const songTable = document.getElementById("songTable");
const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
function renderSongsList(data) {
    let displayData = data || songs;
    let str = "";
    for(let i = 0; i < displayData.length; i++) {
        let song = displayData[i];
        str += `<tr>
                    <td>${song.id}</td>
                    <td>${song.title}</td>
                    <td>${song.artist}</td>
                    <td>
                        <button onclick="editSong(${song.id})">Sửa</button>
                        <button onclick="deleteSong(${song.id})">Xóa</button>
                    </td>
                </tr>`;
    }
    songTable.innerHTML = str;
}
renderSongsList();
function validateSong(title, artist) {
    if(title === "" || artist === "") {
        alert("Vui lòng nhập đầy đủ tên bài hát và ca sĩ");
        return false;
    }
    return true;
}
function addSong() {
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();
    if(!validateSong(title, artist)) {
        return;
    }
    let newId = 1;
    if(songs.length > 0) {
        newId = songs[songs.length - 1].id + 1;
    }
    let newSong = {
        id: newId,
        title: title,
        artist: artist
    };
    songs.push(newSong);
    saveAndRender();
    resetForm();
}
function updateSong() {
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();
    if(!validateSong(title, artist)) {
        return;
    }
    let index = songs.findIndex(song => song.id === editId);
    if(index !== -1) {
        songs[index].title = title;
        songs[index].artist = artist;
    }
    editId = null; 
    document.getElementById("submitBtn").innerText = "Thêm";
    document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
    saveAndRender();
    resetForm();
}
function handleSubmit() {
    if(editId === null) {
        addSong();
    } else {
        updateSong();
    }
}
function editSong(id) {
    let song = songs.find(s => s.id === id);
    if(song) {
        titleInput.value = song.title;
        artistInput.value = song.artist;
        editId = id; 
        submitBtn.innerText = "Cập nhật";
        formTitle.innerText = "Sửa bài hát";
    }
}
function deleteSong(id) {
    if(confirm("Bạn có chắc chắn muốn xóa bài hát này?")) {
        songs = songs.filter(song => song.id !== id);
        saveAndRender();
    }
}
function searchSong() {
    const keyword = document.getElementById("search").value.trim().toLowerCase();
    let filteredSongs = songs.filter(song => song.title.toLowerCase().includes(keyword));
    renderSongsList(filteredSongs);
}
function saveAndRender() {
    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongsList(songs);
}
function resetForm() {
    titleInput.value = "";
    artistInput.value = "";
}
renderSongsList();