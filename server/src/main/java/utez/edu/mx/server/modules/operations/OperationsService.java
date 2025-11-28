package utez.edu.mx.server.modules.operations;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import utez.edu.mx.server.modules.operations.dto.NumsDTO;
import utez.edu.mx.server.utils.ApiResponse;

@Service
public class OperationsService {
    public ResponseEntity<ApiResponse> doSuma(NumsDTO dto){
        ApiResponse body = new ApiResponse(
                "Operación realizada con éxito",
                dto.getNum1() + dto.getNum2(),
                HttpStatus.OK
        );
        return new ResponseEntity<>(body, body.getStatus());
    }
}
