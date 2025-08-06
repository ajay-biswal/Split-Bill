import React, { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

const App = () => {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  const handleShowAddFriend = () => {
    setShowAddFriend((show) => !show)
    setSelectedFriend(null);
  }

  const handleAddFriend = (newFriend) => {
    setFriends((friend) => [...friend, newFriend])
    setShowAddFriend(false);
  }

  const handleSelection = (friend) => {
    setSelectedFriend((curr) => (curr?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }

  const handleSplitBill = (value) => {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    )
    setSelectedFriend(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          onSelection={handleSelection}
          selectedFriend = {setSelectedFriend}
        />
        {showAddFriend && <AddFriendForm onAddFriend={handleAddFriend} />}
        <Button onClick={handleShowAddFriend}>{showAddFriend ? "Close" : "Add Friend" }</Button>
      </div>
      {selectedFriend && <SplitBillForm
        selectedFriend={selectedFriend}
        onSplitBill = {handleSplitBill}
      />}
    </div>
  );
};

function FriendsList({friends, onSelection, selectedFriend}) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelection={onSelection}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

const Friend = ({friend, onSelection, selectedFriend}) => {

  const isSelected = selectedFriend?.id === friend.id
  return (
    <li>
      <img src={friend.image} alt={friend.name} />
      <h3>{ friend.name }</h3>
      {/* red, green and neutral logic for balance */}
      {friend.balance < 0 && 
        <p className="red">you owes {friend.name}  ${ Math.abs(friend.balance)}</p>
      }
      {friend.balance > 0 && (
        <p className="green">{friend.name} owes you ${Math.abs(friend.balance) }</p>
      )}
      {friend.balance === 0 && (
        <p className="even">You and {friend.name } are even</p>
      )}
      <Button onClick={()=>onSelection(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
};

function Button({ onClick, children }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

const AddFriendForm = ({onAddFriend}) => {
  

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      image: `${image}?u=${id}`,
      balance: 0
    }

    onAddFriend(newFriend);
    setName("");
    setImage("");

  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>👀Friend Name</label>
      <input
        type="text"
        name='friendName'
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />
      <label>🌅Image URL</label>
      <input
        type="text"
        name='friendImage'
        value={image}
        onChange={(e)=>setImage(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
};

const SplitBillForm = ({selectedFriend, onSplitBill}) => {
  
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("You");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bill || !paidByUser) return;

    let newBalance;
    if (whoIsPaying === "You") {
      newBalance = bill - paidByUser;
    } else {
      newBalance = -paidByUser;
    }
    onSplitBill(newBalance);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with friend</h2>

      <label>💰 Bill Value</label>
      <input
        name="billValue"
        type="number"
        value={bill}
        onChange={(e)=>setBill(e.target.value)}
      />

      <label>🙎🏻‍♂️Your expenses</label>
      <input
        type="number"
        name="yourExpenses"
        value={paidByUser}
        onChange={(e) => {
          setPaidByUser(Number(e.target.value) > bill ? paidByUser : Number(e.target.value));
        }}
        
      />

      <label>🙍🏼‍♂️{selectedFriend.name}</label>
      <input type="number" disabled name='friendExpense' value={paidByFriend} />

      <label>💰 Who is paying the bill?</label>
      <select name="personSelect" value={whoIsPaying} onChange={(e)=> setWhoIsPaying(e.target.value)}>
        <option value="You">You</option>
        <option value={'friendname'}>{selectedFriend.name }</option>
      </select>

      <Button
      >
        split bill
      </Button>
    </form>
  );
};

export default App;
