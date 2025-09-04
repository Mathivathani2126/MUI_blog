import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import ShareIcon from '@mui/icons-material/Share';
import { Button, Box } from '@mui/material';

const Computing = () => {
  return (
    <div style={{ padding: "20px", textAlign: "center", backgroundColor:"lavenderblush",backgroundImage:'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")', }}>
      <h1>Computing</h1>

      <img
        src="https://www.technewsworld.com/wp-content/uploads/sites/3/2025/08/data-center-power-grid.jpg" 
        alt="Computing"
        style={{
          width: "80%",
          maxWidth: "600px",
          borderRadius: "10px",
          margin: "20px 0"
        }}
      />
      <p>
        The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.
      </p>
      <br/>
      <hr/>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: "20px",
          textAlign: "left",
          marginTop: "20px"
        }}
      >
        <img
          src="https://www.technewsworld.com/wp-content/uploads/sites/3/2025/07/King-of-CPUs.jpg"
          alt="Computing"
          style={{
            width: "200px",
            height: "auto",
            borderRadius: "10px"
          }}
        />
        <p style={{ flex: 1 }}>
          The point of using Lorem Ipsum is that it has a more-or-less normal
          distribution of letters, as opposed to using 'Content here, content
          here', making it look like readable English. Many desktop publishing
          packages and web page editors now use Lorem Ipsum as their default
          model text, and a search for 'lorem ipsum' will uncover many web sites
          still in their infancy.
        </p>
      </div>
      <br/>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: "20px",
          textAlign: "left",
          marginTop: "20px"
        }}
      >
        <img
          src="https://www.technewsworld.com/wp-content/uploads/sites/3/2025/07/Tesla-Samsung.jpg"
          alt="Computing"
          style={{
            width: "200px",
            height: "auto",
            borderRadius: "10px"
          }}
        />
        <p style={{ flex: 1 }}>
          The point of using Lorem Ipsum is that it has a more-or-less normal
          distribution of letters, as opposed to using 'Content here, content
          here', making it look like readable English. Many desktop publishing
          packages and web page editors now use Lorem Ipsum as their default
          model text, and a search for 'lorem ipsum' will uncover many web sites
          still in their infancy.
        </p>
      </div>

      {/* Buttons at the bottom center */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 4 }}>
        <Button
          variant="contained"
          startIcon={<LinkedInIcon />}
          size="small"
          sx={{ textTransform: 'none' }}
        >
          Connect
        </Button>
        <Button
          variant="contained"
          startIcon={<FacebookIcon />}
          size="small"
          color="success"
          sx={{ textTransform: 'none' }}
        >
          Share
        </Button>
        <Button
          variant="contained"
          startIcon={<ShareIcon />}
          size="small"
          color="warning"
          sx={{ textTransform: 'none' }}
        >
          Share
        </Button>
      </Box>
    </div>
  );
};

export default Computing;
